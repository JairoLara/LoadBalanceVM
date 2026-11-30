
import { Head } from '@inertiajs/react';

export default function VerifyEmail() {
    return (
        <>
            <Head title="Email verification" />

            <div className="text-center text-sm">
                Email verification is disabled.
            </div>
        </>
    );
}

VerifyEmail.layout = {
    title: 'Email verification',
    description: 'Email verification is currently disabled.',
};
