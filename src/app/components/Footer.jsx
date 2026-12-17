import { ArrowUpIcon } from "@heroicons/react/24/outline";

export default function Footer() {
  return (
    <footer className="wrap footer">
      <span>Wenglei Wu</span>
      <p>
        Adapted from <a href="https://github.com/judygab/nextjs-portfolio">judygab</a>{" "}
        under the <a href="https://opensource.org/license/MIT">MIT License</a>.
      </p>
      <a className="inline-link" href="#about">Back to top <ArrowUpIcon /></a>
    </footer>
  );
}
