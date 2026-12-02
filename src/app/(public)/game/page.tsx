import { redirect } from "next/navigation";

function page() {
  return redirect("/game/wordpuzzle");
}

export default page;
