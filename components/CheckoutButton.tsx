'use client';

import { loadStripe } from '@stripe/stripe-js';
import toast from 'react-hot-toast';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useState } from 'react';

interface CheckoutButtonProps {
	priceId: string;
	productId: string;
	className?: string;
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function CheckoutButton({ priceId, productId, className }: CheckoutButtonProps) {
	const { data: session } = useSession();
	const user = session?.user;
	const email = user?.email;
	const [isLoading, setIsLoading] = useState(false);

	const handleCheckout = async () => {
		if (!user) {
			toast.error("Please log in first");
			redirect('/api/auth/signin?callbackUrl=/');
			return;
		}

		// If it's a free plan (empty priceId), redirect to app
		if (!priceId) {
			redirect('/app/notes');
			return;
		}

		setIsLoading(true);
		console.log('Loading started:', isLoading);

		const stripe = await stripePromise;
		const response = await fetch('/api/checkout', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				priceId: priceId,
				productId: productId,
				userId: user?.id,
				email: email,
			}),
		});
		const session = await response.json();

		if (response.ok) {
			await stripe?.redirectToCheckout({ sessionId: session.id });
		} else if (response.status === 400) {
			toast.success('You already have access!');
			redirect('/tax-simulator');
		} else {
			toast.error('Something went wrong');
		}

		setIsLoading(false);
	}

	return (
		<button
			className={className || `w-full rounded-lg py-2 transition-colors ${isLoading
				? 'bg-gray-400 cursor-not-allowed'
				: 'bg-[#5059FE] hover:bg-[#4048ed]'
				} text-white font-medium`}
			onClick={handleCheckout}
			disabled={isLoading}
		>
			{isLoading ? (
				<span className="flex items-center justify-center gap-2">
					<svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
						<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
						<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
					</svg>
					Processing...
				</span>
			) : !priceId ? 'Get Started' : 'Start Simulation'}
		</button>
	);
}