
import { useState } from "react";

type FormErrors<T> = Partial<Record<keyof T, string>>;

type UseFormOptions<T> = {
    initialValues: T;
    validate: (values: T) => FormErrors<T>;
};

const useForm = <T extends Record<string, string>>({
    initialValues,
    validate
}: UseFormOptions<T>) => {

    const [values, setValues] = useState<T>(initialValues);
    const [errors, setErrors] = useState<FormErrors<T>>({});
    const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setValues(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const name = e.target.name as keyof T;

        setTouched(prev => ({
            ...prev,
            [name]: true
        }));

        setErrors(validate(values));
    };

    const handleSubmit = (callback: (values: T) => void) => {
        return (e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();

            const validationErrors = validate(values);

            setErrors(validationErrors);

            setTouched(
                Object.keys(values).reduce((acc, key) => {
                    acc[key as keyof T] = true;
                    return acc;
                }, {} as Partial<Record<keyof T, boolean>>)
            );

            if (Object.keys(validationErrors).length === 0) {
                callback(values);
            }
        };
    };

    const reset = () => {
        setValues(initialValues);
        setErrors({});
        setTouched({});
    };

    return {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        reset
    };
}

export default useForm;
