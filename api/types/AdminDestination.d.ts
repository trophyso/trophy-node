/**
 * A page agents can link to.
 */
export interface AdminDestination {
    /** The HTTPS URL of the page. */
    url: string;
    /** What's on the page and when to link to it. */
    description: string;
}
