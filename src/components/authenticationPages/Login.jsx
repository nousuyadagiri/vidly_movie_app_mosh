import React, { useState } from "react";
import Joi from "joi";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Input } from "../common/Input";
import { useFunctionContext } from "../context/FunctionContext";
import { defaultUrl } from "../utils/Utils";
import { Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const { passwordViewRef, viewsPassword, viewPassword, errors, setErrors } =
    useFunctionContext();

  const [newForm, setNewForm] = useState({
    email: "",
    password: "",
  });

  // Schema
  const loginSchema = Joi.object({
    email: Joi.string().min(3).max(100).required().label("Email"),
    password: Joi.string().min(3).max(255).required().label("Password"),
  });

  // Validation function
  const validate = () => {
    const { error } = loginSchema.validate(newForm, { abortEarly: false });
    if (!error) return null;

    const errors = {};
    for (let item of error.details) {
      errors[item.path[0]] = item.message;
    }
    return errors;
  };

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validate();
    setErrors(errors || {});

    if (errors) return;

    try {
      await axios.post(`${defaultUrl}/users/login`, newForm);
      toast.success("Successfully login.");
      navigate("/movies");
      setNewForm({
        email: "",
        password: "",
      });
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Error while logging in. Please try again.");
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-xl-5">
        <div className="card">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <h1 className="h3 mb-5 fw-semibold">Please sign in</h1>

              <div className="form-floating mb-4">
                <Input
                  type="email"
                  value={newForm.email}
                  name="email"
                  placeholder="John@gmail.com"
                  id="email"
                  setNewForm={setNewForm}
                  autoFocus
                  error={errors.email}
                />
                <label htmlFor="email">Email</label>
              </div>
              <div className="form-floating mb-4">
                <Input
                  type="password"
                  value={newForm.password}
                  name="password"
                  placeholder="Password"
                  id="password"
                  setNewForm={setNewForm}
                  ref={passwordViewRef}
                  error={errors.password}
                />
                <label htmlFor="password">Password</label>
                <span
                  className="position-absolute view_password"
                  onClick={viewPassword}
                >
                  {viewsPassword ? (
                    <i className="ri-eye-line"></i>
                  ) : (
                    <i className="ri-eye-off-line"></i>
                  )}
                </span>
              </div>
              <button
                className="btn btn-primary w-100 py-2 mt-4"
                type="submit"
                disabled={validate()}
              >
                Sign in
              </button>
              <p className="mt-3">
                Dont have an account?{" "}
                <Link to="/register" className="text-primary">
                  Signup
                </Link>
              </p>
              <p className="mt-4 mb-3 text-body-secondary">
                &copy; Hakuna Matata 2024
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

// import React from "react";
// import Joi from "joi-browser";
// import Form from "../Form";
// import { toast } from "react-hot-toast";
// import { backEndCallObj } from "../../../services/mainService";

// class CategoryModal extends Form {
//   // Initialize state
//   state = {
//     data: {
//       group_name: this.props.groupName || "", // Set groupName from props
//       category_name: "",
//     },
//     errors: {},
//     isLoading: false,
//   };

//   // Joi schema for validation
//   schema = {
//     category_name: Joi.string()
//       .min(1)
//       .max(20)
//       .required()
//       .label("Category Name"),
//     group_name: Joi.string().min(3).max(13).required().label("Group Name"),
//   };

//   // submit handler
//   doSubmit = async () => {
//     this.setState({ isLoading: true });
//     try {
//       const { data } = this.state;
//       const res = await backEndCallObj("/user/creating_category", data);
//       console.log(res);
//       toast.success("Category created successfully!");
//     } catch (ex) {
//       console.log(ex);
//       toast.error(ex?.response?.data || "An error occurred.");
//     } finally {
//       this.setState({ isLoading: false });
//     }
//   };

//   render() {
//     const { data, errors } = this.state;
//     const { groupName } = this.props; // Access groupName from props

//     return (
//       <>
//         <div
//           className="modal fade"
//           id="addCategory"
//           tabIndex="-1"
//           aria-labelledby="addCategoryLabel"
//           aria-hidden="true"
//         >
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h6 className="modal-title" id="addCategoryLabel">
//                   Create Category
//                 </h6>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   data-bs-dismiss="modal"
//                   aria-label="Close"
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 <form onSubmit={this.handleSubmit}>
//                   {/* Group Name (read-only) */}
//                   <div className="">
//                     <label htmlFor="group-name" className="col-form-label">
//                       Group Name:
//                     </label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       id="group-name"
//                       name="group_name"
//                       placeholder="Enter your group name"
//                       value={groupName} // Directly use props.groupName
//                       readOnly
//                     />
//                     <div className="errorsClass2">
//                       {errors.group_name && <span> {errors.group_name}</span>}
//                     </div>
//                   </div>

//                   {/* Category Name */}
//                   <div className="">
//                     <label htmlFor="category-name" className="col-form-label">
//                       Category Name:
//                     </label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       id="category-name"
//                       name="category_name"
//                       placeholder="Enter your category name"
//                       value={data.category_name}
//                       onChange={this.handleChange} // handleChange for category_name
//                     />
//                     <div className="errorsClass2">
//                       {errors.category_name && (
//                         <span> {errors.category_name}</span>
//                       )}
//                     </div>
//                   </div>

//                   <div className="float-end">
//                     {this.renderButton("Submit", "btn btn-secondary btn-sm")}
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </>
//     );
//   }
// }

// export default React.memo(CategoryModal);

// const validate = () => {
//   const options = { abortEarly: false };
//   const data = { limit, skip };
//   const { error } = Joi.validate(data, schema, options);
//   if (!error) return null;

//   const errors = {};
//   error.details.forEach((item) => {
//     errors[item.path[0]] = item.message;
//   });
//   return errors;
// };

// const errors = validate(); // Validate before making the API call
// setErrors(errors || {});
// if (errors) return;
