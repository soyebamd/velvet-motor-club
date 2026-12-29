import Form from "next/form";

export default function QueryForm({ target }) {
  return (
    <Form action={`/${target}`} className="form">
      <label>
        <input type="text" name="query" placeholder="Search..." />
      </label>
    </Form>
  );
}
