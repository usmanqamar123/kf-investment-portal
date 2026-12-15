
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { NextResponse } from "next/server";

import {
  properties,
  formatMoney,
  formatSize,
} from "@/app/lib/properties";

// Generate the PDF using the supplied property information.
async function generateMemorandum(property) {
  const pdfDoc = await PDFDocument.create();

  pdfDoc.setTitle(`Investment Memorandum - ${property.name}`);
  pdfDoc.setAuthor("Knight Frank - Global Investment Portal");
  pdfDoc.setSubject(`Investment opportunity ${property.id}`);

  const page = pdfDoc.addPage([595.28, 841.89]);

  const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const red = rgb(0.78, 0.06, 0.20);
  const navy = rgb(0.08, 0.14, 0.22);
  const gray = rgb(0.40, 0.43, 0.47);
  const lightGray = rgb(0.92, 0.93, 0.94);
  const white = rgb(1, 1, 1);

  const margin = 48;
  const pageWidth = page.getWidth();

  // Header
  page.drawRectangle({
    x: 0,
    y: 730,
    width: pageWidth,
    height: 112,
    color: navy,
  });

  page.drawText("KNIGHT FRANK", {
    x: margin,
    y: 795,
    size: 12,
    font: boldFont,
    color: white,
  });

  page.drawText("GLOBAL INVESTMENT PORTAL", {
    x: margin,
    y: 777,
    size: 8,
    font: regularFont,
    color: white,
  });

  page.drawText("INVESTMENT MEMORANDUM", {
    x: margin,
    y: 751,
    size: 16,
    font: boldFont,
    color: white,
  });

  // Property title
  page.drawText(property.name, {
    x: margin,
    y: 690,
    size: 20,
    font: boldFont,
    color: navy,
    maxWidth: pageWidth - margin * 2,
  });

  page.drawText(
    `${property.city}, ${property.country}  |  ${property.id}`,
    {
      x: margin,
      y: 668,
      size: 10,
      font: regularFont,
      color: gray,
    }
  );

  page.drawRectangle({
    x: margin,
    y: 652,
    width: 55,
    height: 3,
    color: red,
  });

  // Section heading helper
  const drawHeading = (text, y) => {
    page.drawText(text.toUpperCase(), {
      x: margin,
      y,
      size: 11,
      font: boldFont,
      color: red,
    });
  };

  // Investment metrics
  drawHeading("Investment Overview", 620);

  const metrics = [
    ["ASKING PRICE", formatMoney(property.price)],
    ["ANNUAL INCOME", formatMoney(property.income)],
    ["NET YIELD", `${property.yield ?? 0}%`],
    ["PROPERTY SIZE", formatSize(property.size)],
  ];

  const gap = 10;
  const cardWidth = (pageWidth - margin * 2 - gap * 3) / 4;

  metrics.forEach(([label, value], index) => {
    const x = margin + index * (cardWidth + gap);

    page.drawRectangle({
      x,
      y: 545,
      width: cardWidth,
      height: 60,
      color: lightGray,
    });

    page.drawText(label, {
      x: x + 8,
      y: 586,
      size: 6.5,
      font: boldFont,
      color: gray,
    });

    page.drawText(String(value), {
      x: x + 8,
      y: 565,
      size: 9,
      font: boldFont,
      color: navy,
      maxWidth: cardWidth - 16,
    });
  });

  // Description
  drawHeading("About This Opportunity", 515);

  const drawParagraph = (text, x, y, maxWidth, fontSize = 10) => {
    const words = String(text || "No description provided.").split(/\s+/);
    let line = "";
    let currentY = y;

    for (const word of words) {
      const testLine = line ? `${line} ${word}` : word;

      if (
        regularFont.widthOfTextAtSize(testLine, fontSize) > maxWidth &&
        line
      ) {
        page.drawText(line, {
          x,
          y: currentY,
          size: fontSize,
          font: regularFont,
          color: gray,
        });

        currentY -= 16;
        line = word;
      } else {
        line = testLine;
      }
    }

    if (line) {
      page.drawText(line, {
        x,
        y: currentY,
        size: fontSize,
        font: regularFont,
        color: gray,
      });

      currentY -= 16;
    }

    return currentY;
  };

  let currentY = drawParagraph(
    property.description,
    margin,
    493,
    pageWidth - margin * 2
  );

  // Highlights
  currentY -= 15;
  drawHeading("Key Investment Highlights", currentY);

  currentY -= 25;

  property.highlights.forEach((highlight) => {
    page.drawCircle({
      x: margin + 4,
      y: currentY + 3,
      size: 3,
      color: red,
    });

    page.drawText(String(highlight), {
      x: margin + 17,
      y: currentY,
      size: 10,
      font: regularFont,
      color: navy,
      maxWidth: pageWidth - margin * 2 - 20,
    });

    currentY -= 22;
  });

  // Property information
  currentY -= 25;
  drawHeading("Property Information", currentY);

  currentY -= 25;

  const information = [
    ["Property Reference", property.id],
    ["Location", property.city],
    ["Country", property.country],
    ["Region", property.region],
    ["Asset Class", property.assetClass],
    ["Tenure", property.tenure],
    ["Availability", property.status],
  ];

  information.forEach(([label, value]) => {
    page.drawText(label, {
      x: margin,
      y: currentY,
      size: 9,
      font: regularFont,
      color: gray,
    });

    page.drawText(String(value || "Not specified"), {
      x: 230,
      y: currentY,
      size: 9,
      font: boldFont,
      color: navy,
    });

    currentY -= 19;
  });

  // Disclaimer and footer
  page.drawLine({
    start: { x: margin, y: 50 },
    end: { x: pageWidth - margin, y: 50 },
    thickness: 0.8,
    color: lightGray,
  });

  page.drawText("Knight Frank | Global Investment Portal", {
    x: margin,
    y: 25,
    size: 7,
    font: regularFont,
    color: gray,
  });

  const pdfBytes = await pdfDoc.save();

  return new Response(pdfBytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${property.id}-Investment-Memorandum.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}

// GET: Automatically generate memorandums for original sample properties.
export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const property = properties.find(
      (item) => String(item.id) === String(id)
    );

    if (!property) {
      return NextResponse.json(
        { error: "Property not found. Property details were not supplied." },
        { status: 404 }
      );
    }

    return await generateMemorandum({
      ...property,
      highlights: Array.isArray(property.highlights)
        ? property.highlights
        : [],
      status: property.status || property.availability || "Available",
    });
  } catch (error) {
    console.error("Investment memorandum GET error:", error);

    return NextResponse.json(
      { error: "Unable to generate the investment memorandum." },
      { status: 500 }
    );
  }
}

// POST: Generate memorandums for Admin-created properties.
export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const property = body?.property;

    if (
      !property ||
      !property.id ||
      String(property.id) !== String(id) ||
      !property.name ||
      !property.city ||
      !property.country
    ) {
      return NextResponse.json(
        { error: "Valid property information is required." },
        { status: 400 }
      );
    }

    // Normalize optional fields before generating the PDF.
    const normalizedProperty = {
      id: String(property.id),
      name: String(property.name),
      city: String(property.city),
      country: String(property.country),
      region: String(property.region || "Not specified"),
      assetClass: String(property.assetClass || "Not specified"),
      tenure: String(property.tenure || "Not specified"),
      status: String(
        property.status || property.availability || "Available"
      ),
      price: Number(property.price) || 0,
      income: Number(property.income) || 0,
      yield: Number(property.yield) || 0,
      size: Number(property.size) || 0,
      description: String(property.description || ""),
      highlights: Array.isArray(property.highlights)
        ? property.highlights.map(String)
        : [],
    };

    return await generateMemorandum(normalizedProperty);
  } catch (error) {
    console.error("Investment memorandum POST error:", error);

    return NextResponse.json(
      { error: "Unable to generate the investment memorandum." },
      { status: 500 }
    );
  }
}
