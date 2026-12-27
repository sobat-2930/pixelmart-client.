export async function uploadToImgbb(file: File): Promise<string> {
  const key = process.env.NEXT_PUBLIC_IMGBB_KEY;
  if (!key) throw new Error("ImgBB API key is missing");

  const form = new FormData();
  form.append("image", file);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
    method: "POST",
    body: form,
  });
  const json = await res.json();

  if (!res.ok || !json?.data?.url) {
    throw new Error(json?.error?.message ?? "Image upload failed");
  }
  return json.data.url as string;
}