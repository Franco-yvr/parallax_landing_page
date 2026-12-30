import Head from 'next/head';
import LandingParallax from '../components/LandingParallax';

export default function Home() {
  return (
    <>
      <Head>
        <title>TensorGeeks</title>
        <meta name="description" content="TensorGeeks builds data and Kubernetes compute infrastructure for imaging model development, covering data management, compute management and model development." />
      </Head>
      <LandingParallax />
    </>
  );
}
