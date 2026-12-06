import Link from "next/link";
import styles from "./Button.module.css";

export default function Component_Button({
	href = "",
	label = "",
	title = "",
	ariaLabel = "",
	background_colour = "",
	border_colour = "",
	hover_background_colour = "",
	text_colour = "",
	hover_text_colour = "",
	after = "",
	other_classes = "",
	target = ""
}) {
	const targetProps = target ? { target } : {};
	
	return (
		<Link
			aria-label={ariaLabel}
			className={`px-8 py-3 mx-auto text-xs tracking-widest transition duration-300 border rounded-sm flex ${background_colour} ${border_colour} ${hover_background_colour} ${text_colour} ${hover_text_colour} ${after} hover:-translate-y-1 sm:py-4 lg:uppercase xl:text-sm 3xl:py-5 3xl:text-base leading-none flex items-center gap-1 group/button ${other_classes} ${styles.arrow}`}
			href={href}
			title={title}
			{...targetProps}
		>
			<span>{label}</span>
		</Link>
	);
}