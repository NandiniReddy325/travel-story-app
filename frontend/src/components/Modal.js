import { useEffect } from 'react';

export default function Modal({ children, onClose }) {
	useEffect(() => {
		const handleEsc = (e) => { if (e.key === 'Escape') onClose?.(); };
		document.addEventListener('keydown', handleEsc);
		return () => document.removeEventListener('keydown', handleEsc);
	}, [onClose]);

	return (
		<div className="modal-backdrop" onClick={onClose}>
			<div className="modal-card" onClick={(e) => e.stopPropagation()}>
				{children}
			</div>
		</div>
	);
}


