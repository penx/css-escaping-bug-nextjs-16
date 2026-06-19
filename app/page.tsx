export default function Home() {
  return (
    <>
      <style>{`
.example {
  border: 1px solid red;
  width: 20px;
  height: 20px;
}
[data-attr="example1"] {
  border: 2px solid blue;
}
[data-attr=example2] {
  border: 2px solid blue;
}
`}</style>
      <div className="example" data-attr="example1" />
      <div className="example" data-attr="example2" />
    </>
  );
}
