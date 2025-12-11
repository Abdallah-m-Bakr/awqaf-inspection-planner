import {
  Document,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
  AlignmentType,
  HeadingLevel,
  BorderStyle,
  ShadingType,
  VerticalAlign,
  PageOrientation,
  convertInchesToTwip
} from 'docx'
import { saveAs } from 'file-saver'

export async function exportToWord(planData) {
  const { header, days } = planData

  // Create header paragraphs
  const headerParagraphs = [
    new Paragraph({
      children: [
        new TextRun({
          text: 'وزارة الأوقاف المصرية',
          bold: true,
          size: 36,
          font: 'Arial',
        })
      ],
      alignment: AlignmentType.CENTER,
      bidirectional: true,
      spacing: { after: 200 }
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `خطة السير عن شهر ${header.monthName} / سنة ${header.year}`,
          bold: true,
          size: 32,
          font: 'Arial',
        })
      ],
      alignment: AlignmentType.CENTER,
      bidirectional: true,
      spacing: { after: 400 }
    }),
    new Paragraph({
      children: [
        new TextRun({ text: `الإدارة: `, bold: true, size: 24, font: 'Arial' }),
        new TextRun({ text: header.department, size: 24, font: 'Arial' }),
        new TextRun({ text: '     ', size: 24 }),
        new TextRun({ text: `اسم المفتش: `, bold: true, size: 24, font: 'Arial' }),
        new TextRun({ text: header.inspectorName || '..................', size: 24, font: 'Arial' }),
      ],
      bidirectional: true,
      spacing: { after: 200 }
    }),
    new Paragraph({
      children: [
        new TextRun({ text: `المديرية: `, bold: true, size: 24, font: 'Arial' }),
        new TextRun({ text: header.directorate, size: 24, font: 'Arial' }),
        new TextRun({ text: '     ', size: 24 }),
        new TextRun({ text: `المنطقة: `, bold: true, size: 24, font: 'Arial' }),
        new TextRun({ text: header.area || '..................', size: 24, font: 'Arial' }),
      ],
      bidirectional: true,
      spacing: { after: 400 }
    }),
  ]

  // Create table header
  const tableHeaderRow = new TableRow({
    tableHeader: true,
    children: [
      createHeaderCell('التاريخ'),
      createHeaderCell('المسجد / المساجد'),
      createHeaderCell('موقع المسجد'),
      createHeaderCell('وقت المرور'),
      createHeaderCell('ملاحظات'),
    ]
  })

  // Create table rows for each day
  const tableRows = days.map(day => {
    if (day.dayType === 'راحة') {
      return new TableRow({
        children: [
          createCell(day.date),
          createMergedCell('راحة أسبوعية', 3),
          createCell(''),
        ]
      })
    }

    if (day.dayType === 'أعمال مكتب') {
      return new TableRow({
        children: [
          createCell(day.date),
          createMergedCell('أعمال مكتب', 3),
          createCell(day.notes || ''),
        ]
      })
    }

    // Regular day with mosques
    const mosquesText = day.mosques.map(m => m.name || '-').join('\n')
    const locationsText = day.mosques.map(m => m.location || '-').join('\n')
    const timesText = day.mosques.map(m => m.time || '-').join('\n')

    return new TableRow({
      children: [
        createCell(day.date),
        createCell(mosquesText),
        createCell(locationsText),
        createCell(timesText),
        createCell(day.notes || ''),
      ]
    })
  })

  // Create table
  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [tableHeaderRow, ...tableRows],
    visuallyRightToLeft: true
  })

  // Footer signatures
  const footerParagraphs = [
    new Paragraph({
      children: [],
      spacing: { before: 600 }
    }),
    new Paragraph({
      children: [
        new TextRun({ text: 'المفتش', bold: true, size: 24, font: 'Arial' }),
        new TextRun({ text: '                                                               ', size: 24 }),
        new TextRun({ text: 'مدير الإدارة', bold: true, size: 24, font: 'Arial' }),
      ],
      bidirectional: true,
      spacing: { before: 400 }
    }),
    new Paragraph({
      children: [
        new TextRun({ text: '..................', size: 24, font: 'Arial' }),
        new TextRun({ text: '                                                               ', size: 24 }),
        new TextRun({ text: '..................', size: 24, font: 'Arial' }),
      ],
      bidirectional: true,
      spacing: { before: 200 }
    }),
  ]

  // Create document with landscape orientation and smaller margins
  const doc = new Document({
    sections: [{
      properties: {
        bidi: true,
        page: {
          size: {
            orientation: PageOrientation.LANDSCAPE,
            width: convertInchesToTwip(11.69), // A4 width
            height: convertInchesToTwip(8.27)  // A4 height
          },
          margin: {
            top: convertInchesToTwip(0.5),
            bottom: convertInchesToTwip(0.5),
            left: convertInchesToTwip(0.5),
            right: convertInchesToTwip(0.5)
          }
        }
      },
      children: [
        ...headerParagraphs,
        table,
        ...footerParagraphs
      ]
    }]
  })

  // Generate and save
  const blob = await Packer.toBlob(doc)
  saveAs(blob, `خطة_السير_${header.monthName}_${header.year}.docx`)
}

function createHeaderCell(text) {
  return new TableCell({
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: true,
            size: 22,
            font: 'Arial',
            color: 'FFFFFF'
          })
        ],
        alignment: AlignmentType.CENTER,
        bidirectional: true
      })
    ],
    shading: {
      type: ShadingType.SOLID,
      color: '16a34a'
    },
    verticalAlign: VerticalAlign.CENTER
  })
}

function createCell(text) {
  return new TableCell({
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text: text || '',
            size: 20,
            font: 'Arial'
          })
        ],
        alignment: AlignmentType.CENTER,
        bidirectional: true
      })
    ],
    verticalAlign: VerticalAlign.CENTER,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
      bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
      left: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
      right: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
    }
  })
}

function createMergedCell(text, columnSpan) {
  return new TableCell({
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: true,
            size: 22,
            font: 'Arial',
            color: 'FF8C00'
          })
        ],
        alignment: AlignmentType.CENTER,
        bidirectional: true
      })
    ],
    columnSpan,
    verticalAlign: VerticalAlign.CENTER,
    shading: {
      type: ShadingType.SOLID,
      color: 'FFF3E0'
    },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
      bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
      left: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
      right: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
    }
  })
}
