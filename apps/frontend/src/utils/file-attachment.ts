export const fileToBase64 = async (file: File): Promise<string> => {
  const arrayBuffer = await file.arrayBuffer();
  const uint8Array = new Uint8Array(arrayBuffer);

  let binaryString = '';
  uint8Array.forEach((byte) => {
    binaryString += String.fromCodePoint(byte);
  });
  return btoa(binaryString);
};

export const blobToBase64 = async (blob: Blob): Promise<string> => {
  const arrayBuffer = await blob.arrayBuffer();
  const uint8Array = new Uint8Array(arrayBuffer);

  let binaryString = '';
  uint8Array.forEach((byte) => {
    binaryString += String.fromCodePoint(byte);
  });
  return btoa(binaryString);
};
