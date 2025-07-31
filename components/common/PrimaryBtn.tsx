interface IAttr {
  href: string;
  className?: string;
  label: string;
  target?: string;
  isBlank?: boolean;
}

export default function PrimaryBtn({ href, className = "", label, target = "_self", isBlank }: IAttr) {
  return (
    <a href={href} className={`primary-btn ${className} body-medium`} target={target} rel={isBlank ? "noopener" : undefined}>
      {label}
    </a>
  );
}
