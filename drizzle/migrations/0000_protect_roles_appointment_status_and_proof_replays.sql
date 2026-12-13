ALTER FUNCTION public.has_role(uuid, public.app_role) SECURITY INVOKER;
ALTER POLICY "Anyone can book an appointment" ON public.appointments WITH CHECK (status = 'pending');
CREATE UNIQUE INDEX consultation_payments_proof_path_unique ON public.consultation_payments (proof_path);