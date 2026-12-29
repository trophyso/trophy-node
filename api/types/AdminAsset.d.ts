/**
 * An image agents can show in emails.
 */
export interface AdminAsset {
    /** The HTTPS URL of the image. */
    url: string;
    /** What the image shows and when to use it. */
    description: string;
}
