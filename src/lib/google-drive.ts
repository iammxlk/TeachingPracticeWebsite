export function getDriveThumbnailUrl(fileId: string, width = 1000): string {
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w${width}`;
}

export function getDrivePdfPreviewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`;
}

export function getDriveViewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/view`;
}

export function getDriveFolderUrl(folderId: string): string {
  return `https://drive.google.com/drive/folders/${encodeURIComponent(folderId)}`;
}

export function calculateThaiAge(
  birthDateIso: string,
  referenceDate: Date = new Date(),
): number {
  const [y, m, d] = birthDateIso.split('-').map(Number);
  const refYear = referenceDate.getUTCFullYear();
  const refMonth = referenceDate.getUTCMonth() + 1;
  const refDay = referenceDate.getUTCDate();

  let age = refYear - y;
  if (refMonth < m || (refMonth === m && refDay < d)) {
    age -= 1;
  }
  return age;
}
