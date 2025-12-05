import CabinView from "@/components/CabinView";
import { getCabin } from "@/lib/data-service";
import Head from "next/head";
import { useRouter } from "next/router";
//fetch data on the server at request time
export async function getServerSideProps({ params }) {
  const cabin = await getCabin(params.cabinId);
  return { props: { cabin } };
}

// getStaticPaths() <- if we defined the cabinId we can use this to generate the page statically
// accept the acin as a prop to render it
function Cabin({ cabin }) {
  const router = useRouter();
  return (
    <>
      <Head>
        <title>Cabin {cabin.name} / The Wild Oasis</title>
      </Head>
      {/* <div>Cabin # {router.query.cabinId}</div> */}
      <div className="max-w-6xl mx-auto mt-8">
        <CabinView cabin={cabin} />
      </div>
    </>
  );
}

export default Cabin;
