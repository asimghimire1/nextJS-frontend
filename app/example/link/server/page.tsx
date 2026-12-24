import { action } from "./action";

export default function Page() {
  console.log("server action page");
  return (
    <form action={action}>
      <button type="submit">Go to Image Fast</button>
    </form>
  );
}