type GPAResultProps = {
  gpa: number | null;
  onCalculate: () => void;
};

export default function GPAResult({ gpa, onCalculate }: GPAResultProps) {
  return (
    <div style={{ marginTop: 15 }}>
      <button onClick={onCalculate}>คำนวณ GPA</button>
      {gpa !== null && (
        <p style={{ fontWeight: "bold" }}>🎯 GPA = {gpa.toFixed(2)}</p>
      )}
    </div>
  );
}
