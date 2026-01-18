import { redirect } from "next/navigation";

function page() {
  redirect("/admin/dashboard");
}

export default page;
