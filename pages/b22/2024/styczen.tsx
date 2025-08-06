
import Image from 'next/image';

export default function Styczen2024() {
  return (
    <div>
      <h1>Powtórka w zawodzie: B22 – styczeń 2024</h1>
      <h2>Zadanie 6</h2>
      <p>Urządzenie, którego wyświetlacz przedstawiony jest na ilustracji, steruje pracą:</p>
      <Image src="/images/b22-2024-01-zad6.png" alt="Zadanie 6" width={400} height={200} />
      <ul>
        <li>A. pompy ciepła</li>
        <li>B. instalacji solarnej</li>
        <li><strong>C. instalacji fotowoltaicznej ✅</strong></li>
        <li>D. kotła gazowego na biomasę</li>
      </ul>
    </div>
  );
}
