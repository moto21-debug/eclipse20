import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { createR2Client, getR2Env } from "./r2Client.js";
import { hasValidSession } from "./session.js";

const VIDEO_KEY = "videos/VID_20260612_202612.mp4";
const SIGNED_URL_EXPIRES_IN_SECONDS = 10 * 60;

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!hasValidSession(req.headers.cookie)) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const { bucket } = getR2Env();
    const r2 = createR2Client();

    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: VIDEO_KEY,
      ResponseContentType: "video/mp4",
    });

    const url = await getSignedUrl(r2, command, {
      expiresIn: SIGNED_URL_EXPIRES_IN_SECONDS,
    });

    res.setHeader("Cache-Control", "no-store, max-age=0");
    return res.status(200).json({
      url,
      expiresIn: SIGNED_URL_EXPIRES_IN_SECONDS,
    });
  } catch (error) {
    console.error("Failed to create signed R2 video URL", error);
    return res.status(500).json({ error: "Unable to load private video" });
  }
}
