import type { Location } from "@/data/locations";

export function ContactLinks({ phone, tel, email }: Pick<Location, "phone" | "tel" | "email">) {
  return (
    <>
      P :{" "}
      <a href={`tel:${tel}`} className="hover:underline focus-visible:underline">
        {phone}
      </a>
      <br />M :{" "}
      <a href={`mailto:${email}`} className="hover:underline focus-visible:underline">
        {email}
      </a>
    </>
  );
}
