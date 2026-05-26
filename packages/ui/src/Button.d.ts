import React from 'react';
export interface ButtonProps {
    variant?: 'primary' | 'secondary';
    label: string;
    onPress?: () => void;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    className?: string;
    type?: 'button' | 'submit' | 'reset';
}
export declare function Button({ variant, label, onPress, onClick, className, type }: ButtonProps): React.JSX.Element;
//# sourceMappingURL=Button.d.ts.map