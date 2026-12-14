import styles from "./deployment-demo.module.css";

export default function PaperParcel({ phase }: { phase: string }) {
  return (
    <svg viewBox="0 0 460 430" className={styles.parcel} data-phase={phase} aria-hidden="true">
      <defs>
        <linearGradient id="paper" x2=".7" y2="1">
          <stop stopColor="#fff" /><stop offset="1" stopColor="#d5e3fa" />
        </linearGradient>
        <linearGradient id="shade" x2="1" y2=".6">
          <stop stopColor="#879fc7" /><stop offset="1" stopColor="#c1d5f3" />
        </linearGradient>
        <linearGradient id="blue" x2=".4" y2="1">
          <stop stopColor="#428fff" /><stop offset="1" stopColor="#0941e4" />
        </linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <ellipse cx="249" cy="370" rx="149" ry="25" fill="#26446d" opacity=".23" filter="url(#soft)" />
      <g className={styles.box}>
        <path fill="#94abd0" d="M104 239 230 195 356 239 230 290Z" />
        <path fill="#637eac" d="M104 239 230 195V290Z" />
        <g className={styles.flaps}>
          <path fill="url(#paper)" d="M104 239 230 195 157 166 32 207Z" />
          <path fill="#fff" d="M356 239 230 195 303 166 428 207Z" />
        </g>
        <g className={styles.contents}>
          {[0, 1].map(i => (
            <g key={i} transform={`translate(0 ${i * -46})`}>
              <path className={styles.sheet} fill="url(#paper)" d="M130 206 230 169 330 206 230 244Z" />
            </g>
          ))}
          <g className={styles.cube}>
            <path fill="#498dff" d="M161 44 230 17 299 44 230 72Z" />
            <path fill="url(#blue)" d="M161 44 230 72V145L161 117Z" />
            <path fill="#0737be" d="M299 44 230 72V145L299 117Z" />
            <path fill="#0034ae" opacity=".45" d="M230 72 299 44 230 111 161 117Z" />
          </g>
        </g>
        <g className={styles.launch}>
          <g className={styles.arrow}>
            <path fill="url(#blue)" d="M205 94H255V212L230 227 205 212Z" />
            <path fill="#0737be" d="M230 94H255V212L230 227Z" />
            <path fill="#042d98" d="M205 96H255V137L205 120Z" />
            <path fill="url(#blue)" d="M230 25 120 137 230 104 340 137Z" />
            <path fill="#0737be" d="M230 25V104L340 137Z" />
            <path fill="#6ba6ff" d="M230 25 120 137 198 88Z" />
          </g>
        </g>
        <path fill="url(#paper)" d="M104 239 230 290V403L104 350Z" />
        <path fill="url(#shade)" d="M356 239 230 290V403L356 350Z" />
        <g className={styles.flaps}>
          <path fill="#fff" d="M104 239 230 290 150 315 24 263Z" />
          <path fill="url(#paper)" d="M356 239 230 290 310 315 436 263Z" />
        </g>
        <g className={styles.seal}>
          <path fill="#fff" d="M104 239 230 195 356 239 230 290Z" />
          <path fill="url(#blue)" d="M148 223 181 212 307 259V305L274 319V272Z" />
        </g>
      </g>
      <g className={styles.check}>
        <path fill="url(#blue)" d="M136 125 176 114 216 160 186 195Z" />
        <path fill="#123cc2" d="M186 195 176 114 216 160Z" />
        <path className={styles.fold} fill="url(#blue)" d="M186 195 286 54 339 43 244 189Z" />
      </g>
    </svg>
  );
}
