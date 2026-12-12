export const maxImageBytes = 5 * 1024 * 1024;

export async function uploadImage(url: string, file: File) {
  const response = await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });
  if (!response.ok) throw new Error("Upload failed");
}
