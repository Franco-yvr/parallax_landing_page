import Head from 'next/head';
import LandingParallax from '../components/LandingParallax';

export default function Home() {
  return (
    <>
      <Head>
        <title>TensorGeeks</title>
        <meta name="description" content="TensorGeeks builds cloud infrastructure for imaging AI, covering data management, compute management and model development." />
      </Head>
      <LandingParallax />
    </>
  );
}
