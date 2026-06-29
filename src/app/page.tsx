import AppShell from "@/components/layout/AppShell";
import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <AppShell>

      <h1 className="mb-2 text-4xl font-bold">
        Dashboard
      </h1>

      <p className="mb-8 text-slate-500">
        Welcome to Triology Academy LMS.
      </p>

      <div className="grid gap-6 md:grid-cols-3">

        <Card
          title="Students"
          value="0"
        />

        <Card
          title="Teachers"
          value="0"
        />

        <Card
          title="Courses"
          value="3"
        />

      </div>

      <div className="mt-8">

        <Button>
          Add Student
        </Button>

      </div>

    </AppShell>
  );
}

function Card({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow">

      <p className="text-slate-500">
        {title}
      </p>

      <h2 className="mt-2 text-4xl font-bold">
        {value}
      </h2>

    </div>
  );
}