import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfileCodeVerification() {
  return (
    <Card className="md:col-span-2 bg-gray-900 border-gray-800 text-white">
      <CardHeader>
        <CardTitle>Code Verification</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is the code verification step.</p>
      </CardContent>
    </Card>
  );
}
