import { Trash2 } from 'lucide-react';
import { useEffect, useId, useState } from 'react';

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
    Button,
    Field,
    FieldLabel,
    Input
} from '@nangohq/design-system';

import type { AlertDialogContentProps } from '@nangohq/design-system';

interface DestructiveActionModalProps {
    title: React.ReactNode;
    description: React.ReactNode;
    confirmationKeyword: string;
    confirmButtonText: string;
    cancelButtonText?: string;
    trigger?: React.ReactNode;
    onConfirm: () => void;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    size?: AlertDialogContentProps['size'];
}

export const DestructiveActionModal: React.FC<DestructiveActionModalProps> = ({
    title,
    description,
    confirmationKeyword,
    confirmButtonText,
    cancelButtonText = 'Cancel',
    trigger,
    onConfirm,
    open,
    onOpenChange,
    size
}) => {
    const [confirmText, setConfirmText] = useState('');
    const inputId = useId();
    const formId = useId();
    const isConfirmed = confirmText === confirmationKeyword;

    // Controlled `open` changes (e.g. parent setOpen(false) after confirm) do not fire Radix
    // onOpenChange, so reset from the prop as well as from user-driven closes.
    useEffect(() => {
        if (!open) {
            setConfirmText('');
        }
    }, [open]);

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}
            <AlertDialogContent size={size} destructive>
                <AlertDialogHeader icon={<Trash2 />}>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>{description}</AlertDialogDescription>
                </AlertDialogHeader>
                <form
                    id={formId}
                    className="px-4 pb-4"
                    onSubmit={(event) => {
                        event.preventDefault();
                        if (isConfirmed) {
                            onConfirm();
                        }
                    }}
                >
                    <Field>
                        <FieldLabel htmlFor={inputId}>
                            <span>
                                Type <code className="type-code-regular-sm">{confirmationKeyword}</code> to confirm
                            </span>
                        </FieldLabel>
                        <Input
                            id={inputId}
                            name="confirmation"
                            mono
                            value={confirmText}
                            onChange={(event) => setConfirmText(event.target.value)}
                            autoComplete="off"
                            spellCheck={false}
                        />
                    </Field>
                </form>
                <AlertDialogFooter>
                    <AlertDialogCancel>{cancelButtonText}</AlertDialogCancel>
                    <Button type="submit" form={formId} variant="danger" size="sm" disabled={!isConfirmed}>
                        {confirmButtonText}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};
