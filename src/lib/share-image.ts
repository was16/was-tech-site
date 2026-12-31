import sharp from 'sharp';

export const shareImageSize = { width: 1200, height: 630 };

const margin = 80;
const fontfile = './src/assets/fonts/Figtree.ttf';

async function renderText(text: string, font: string, color: string) {
  const escaped = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  const { data, info } = await sharp({
    text: {
      text: `<span foreground="${color}">${escaped}</span>`,
      font,
      fontfile,
      width: shareImageSize.width - margin * 2,
      dpi: 72,
      rgba: true,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });
  return { input: data, height: info.height };
}

/** The picture that social networks show beside a shared link. */
export async function renderShareImage(heading: string, description: string) {
  const brand = await renderText('WAS Tech', 'Figtree Bold 36', '#3ddc97');
  const title = await renderText(heading, 'Figtree Semi-Bold 64', '#ecefed');
  const text = await renderText(description, 'Figtree 30', '#a0a8a4');
  const textTop = shareImageSize.height - margin - text.height;

  return sharp({ create: { ...shareImageSize, channels: 3, background: '#0c0e0d' } })
    .composite([
      { input: brand.input, left: margin, top: margin },
      { input: title.input, left: margin, top: textTop - 36 - title.height },
      { input: text.input, left: margin, top: textTop },
    ])
    .png()
    .toBuffer();
}
