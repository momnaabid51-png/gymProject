import ShopClient from "./ShopClient";

export const metadata = {
  title: "Shop — Sabna Gym",
};

export default function ShopPage({
  searchParams,
}: {
  searchParams: { category?: string; search?: string };
}) {
  return (
    <ShopClient
      initialCategory={searchParams.category}
      initialSearch={searchParams.search}
    />
  );
}
