export const instant = false;
export default async function Page({
    searchParams
}: {
    searchParams: Promise<{ download?: string, page?: string }>;
}) {
    const { download } = await searchParams;
    return (
        <div>
          
         </div>
    );
}