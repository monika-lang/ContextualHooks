import useForm from "../hooks/useForm";

const FormPage = () => {
    const {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        reset
    } = useForm({
        initialValues: {
            username: "",
            email: "",
            password: ""
        },

        validate: (values) => {
            const errors: {
                username?: string;
                email?: string;
                password?: string;
            } = {};

            if (values.username.length < 3)
                errors.username = "Minimum 3 characters";

            if (!values.email.includes("@"))
                errors.email = "Invalid email";

            if (values.password.length < 6)
                errors.password = "Minimum 6 characters";

            return errors;
        }
    });

    return (
        <form onSubmit={handleSubmit(values => console.log(values))}>
            <div>
                <input
                    name="username"
                    value={values.username}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Username"
                />
                {touched.username && errors.username}
            </div>

            <div>
                <input
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Email"
                />
                {touched.email && errors.email}
            </div>

            <div>
                <input
                    name="password"
                    type="password"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Password"
                />
                {touched.password && errors.password}
            </div>

            <button type="submit">Submit</button>
            <button type="button" onClick={reset}>Reset</button>
        </form>
    );
}

export default FormPage;