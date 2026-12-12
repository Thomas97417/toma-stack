import type { CSSProperties } from "react";

// Keep the light theme inline for email clients that remove the style block.
const muted = "#596964";
const ink = "#172f2c";
export const styles = {
  page: {
    margin: 0,
    backgroundColor: "#f5f5ee",
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    color: ink,
  },
  frame: { padding: "36px 16px 48px" },
  container: { maxWidth: "552px", margin: "0 auto" },
  brand: {
    color: ink,
    overflowWrap: "anywhere",
    textAlign: "center",
    fontSize: "23px",
    fontWeight: 700,
    letterSpacing: "-1px",
    lineHeight: "40px",
    margin: "0 0 24px",
  },
  logo: {
    display: "inline-block",
    width: "auto",
    height: "auto",
    maxWidth: "40px",
    verticalAlign: "middle",
    marginRight: "7px",
    borderRadius: "12px",
  },
  card: {
    backgroundColor: "#fffefa",
    border: "1px solid #e1e6dc",
    borderRadius: "26px",
    borderSpacing: 0,
    borderCollapse: "separate",
  },
  banner: {
    display: "block",
    width: "100%",
    height: "auto",
    borderRadius: "25px 25px 0 0",
  },
  content: { padding: "36px 7% 30px", textAlign: "center" },
  title: {
    color: ink,
    fontSize: "36px",
    letterSpacing: "-1.35px",
    fontWeight: 700,
    lineHeight: "1.18",
    margin: 0,
  },
  emphasis: {
    color: "#c65121",
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontWeight: 400,
    letterSpacing: "-1px",
    fontSize: "1.08em",
  },
  description: {
    color: muted,
    fontSize: "16px",
    lineHeight: "25px",
    margin: "14px auto 26px",
    maxWidth: "375px",
    overflowWrap: "anywhere",
    textWrap: "balance",
  },
  action: {
    backgroundColor: "#174b40",
    borderRadius: "50px",
    color: "#fffef6",
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: "20px",
    padding: "15px 28px",
    textDecoration: "none",
  },
  expiry: {
    color: muted,
    fontSize: "13px",
    lineHeight: "20px",
    margin: "14px 0 0",
  },
  divider: { borderColor: "#e1e6dc", margin: "28px 0 20px" },
  note: {
    color: muted,
    fontSize: "13px",
    lineHeight: "20px",
    margin: "0 auto",
    maxWidth: "368px",
    textWrap: "balance",
  },
} satisfies Record<string, CSSProperties>;

export const emailCss = `
  @media only screen and (max-width: 520px) {
    .frame { padding: 22px 12px 32px !important; }
    .content { padding: 28px 20px 24px !important; }
    .title { font-size: 28px !important; letter-spacing: -1px !important; }
  }
  @media only screen and (max-width: 360px) {
    .title { font-size: 25px !important; }
  }
  @media (prefers-color-scheme: dark) {
    .page, .frame { background-color: #0c1a1d !important; }
    .card { background-color: #12262a !important; }
    .card, .divider { border-color: #284044 !important; }
    .ink { color: #f3f5ef !important; }
    .accent { color: #ffab73 !important; }
    .muted { color: #acc0be !important; }
    .action { background-color: #9adecb !important; color: #0c332d !important; }
  }
`;
