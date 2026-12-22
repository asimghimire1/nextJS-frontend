export const instant = false;
export default async function Page({
    params
}: {
    params: Promise<{ id?: string[] }>;
}) {
    const { id } = await params;
    const full = id?.join("/");
    return (
        <div>
          [[...id]] wala page: {full}
         </div>
    );
}