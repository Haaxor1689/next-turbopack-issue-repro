import { S3 } from '@aws-sdk/client-s3';

/** Add your relevant code here for the issue to reproduce */
export default function Home() {
  const client = new S3({
    region: '',
    endpoint: '',
    credentials: { accessKeyId: '', secretAccessKey: '' }
  });

  return null;
}
