import { useRouter } from "next/router";

function DtetailsPage() {
   const router = useRouter();
   const newsId = router.query.newsId;
   
  return <h1>The Details Page</h1>;
}
export default DtetailsPage;
