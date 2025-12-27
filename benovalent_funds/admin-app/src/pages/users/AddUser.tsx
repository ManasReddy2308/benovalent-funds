import React from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addUserSchema } from "../../schemas/addUser.schema";
import type { AddUserFormData } from "../../schemas/addUser.schema";
import AdminLayout from "../../components/layout/AdminLayout";

const AddUser: React.FC = () => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AddUserFormData>({
    resolver: zodResolver(addUserSchema),
    defaultValues: { roleType: "USER" },
  });

  const dob = watch("dob");

  React.useEffect(() => {
    if (dob) {
      const age =
        new Date().getFullYear() - new Date(dob).getFullYear();
      setValue("age", age);
    }
  }, [dob, setValue]);

  const onSubmit = (data: AddUserFormData) => {
    console.log("ADMIN ADD USER:", data);
    alert("User added successfully (Auto-approved)");
  };

  return (
    <AdminLayout>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Add User
      </Typography>

      <Paper sx={{ p: 4 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 3,
            }}
          >
            <TextField label="Salutation" select {...register("salutation")}>
              <MenuItem value="Mr">Mr</MenuItem>
              <MenuItem value="Ms">Ms</MenuItem>
            </TextField>

            <TextField label="Full Name" {...register("fullName")} error={!!errors.fullName} />

            <TextField label="Relation" {...register("relation")} />

            <TextField label="Father / Husband Name" {...register("guardianName")} />

            <TextField type="date" label="DOB" InputLabelProps={{ shrink: true }} {...register("dob")} />

            <TextField label="Age" disabled {...register("age", { valueAsNumber: true })} />

            <TextField label="Gender" select {...register("gender")}>
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
            </TextField>

            <TextField label="Profession" {...register("profession")} />

            <TextField label="Education" {...register("education")} />

            <TextField label="Education Type" {...register("educationType")} />

            <TextField label="Grade / Percentage" {...register("grade")} />

            <TextField label="Marital Status" select {...register("maritalStatus")}>
              <MenuItem value="Single">Single</MenuItem>
              <MenuItem value="Married">Married</MenuItem>
            </TextField>

            <TextField
              label="Aadhaar"
              inputProps={{ maxLength: 12 }}
              {...register("aadhaar")}
            />

            <TextField
              label="Personal ID"
              disabled
              {...register("personalId")}
            />

            <TextField
              label="Mobile"
              inputProps={{ maxLength: 10 }}
              {...register("mobile")}
            />

            <TextField label="Email" {...register("email")} />

            <TextField
              label="Address"
              multiline
              rows={2}
              {...register("address")}
            />

            <TextField type="password" label="Password" {...register("password")} />

            <TextField type="password" label="Confirm Password" {...register("confirmPassword")} />

            <Button variant="outlined" component="label">
              Upload Photo
              <input hidden type="file" {...register("photo")} />
            </Button>
          </Box>

          <Box mt={4}>
            <Button type="submit" variant="contained">
              Create User
            </Button>
          </Box>
        </form>
      </Paper>
    </AdminLayout>
  );
};

export default AddUser;
