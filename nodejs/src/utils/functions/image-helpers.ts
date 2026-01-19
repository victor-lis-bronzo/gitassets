// src/utils/imageHelpers.ts

/**
 * Checks if a given URL points to an image based on common extensions.
 */
export const isImageUrl = (url: string): boolean => {
  return /(\.png|\.jpe?g|\.gif|\.svg|\.webp)(\?.*)?$/i.test(url);
};

/**
 * Fetches an image from a URL and returns its base64 representation along with the MIME type.
 */
export const fetchImageBase64 = async (url: string): Promise<{ base64: string; mime: string }> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch image from ${url}`);
  }
  const mime = response.headers.get('content-type') || 'application/octet-stream';
  const arrayBuffer = await response.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString('base64');
  return { base64, mime };
};
