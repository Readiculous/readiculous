import * as React from "react";

import { cn } from "@/lib/utils";

export interface LabelProps
	extends Omit<React.LabelHTMLAttributes<HTMLLabelElement>, "children"> {
	children?: React.ReactNode;
	/**
	 * If provided, renders a real <label> associated to the control by id.
	 * If omitted, renders a <span> to avoid a11y violations.
	 */
	htmlFor?: string;
}

const Label = React.forwardRef<HTMLElement, LabelProps>(
	({ className, children, htmlFor, ...rest }, ref) => {
		const classNames = cn(
			"font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
			className,
		);

		if (htmlFor) {
			return (
				<label
					ref={ref as React.Ref<HTMLLabelElement>}
					className={classNames}
					htmlFor={htmlFor}
					{...(rest as React.LabelHTMLAttributes<HTMLLabelElement>)}
				>
					{children}
				</label>
			);
		}

		return (
			<span
				ref={ref as React.Ref<HTMLSpanElement>}
				className={classNames}
				{...(rest as React.HTMLAttributes<HTMLSpanElement>)}
			>
				{children}
			</span>
		);
	},
);
Label.displayName = "Label";

export { Label };
