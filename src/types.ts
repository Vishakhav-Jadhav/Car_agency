// /types.ts

export interface FormData {
  fullName: string;
  phone: string;
  email: string;
  vehicleRentalService: string;
}

// Define props for the form component
export interface RequestQuoteFormProps {
  onSubmit: (data: FormData) => void;
}