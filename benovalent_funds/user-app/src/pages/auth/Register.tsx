import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Container,
  Paper,
  TextField,
  Typography,
  MenuItem,
  Button,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../schemas/register.schema";
import type { RegisterFormData } from "../../schemas/register.schema";

const Register: React.FC = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [personalId, setPersonalId] = useState("");
  const [age, setAge] = useState<number>(0);
  const [aadhaarMasked, setAadhaarMasked] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [passwordStrength, setPasswordStrength] =
    useState<"Weak" | "Medium" | "Strong" | "">("");
  const [popupError, setPopupError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { roleType: "USER" },
  });

  const roleType = watch("roleType");
  const aadhaar = watch("aadhaar");
  const dob = watch("dob");
  const password = watch("password");

  /* Aadhaar → Personal ID + Mask */
  useEffect(() => {
    if (aadhaar && aadhaar.length === 12) {
      const pid = aadhaar.substring(0, 6);
      setPersonalId(pid);
      setValue("personalId", pid);
      setAadhaarMasked(`XXXX XXXX ${aadhaar.slice(-4)}`);
    } else {
      setAadhaarMasked(aadhaar || "");
    }
  }, [aadhaar, setValue]);

  /* DOB → Age */
  useEffect(() => {
    if (dob) {
      const birth = new Date(dob);
      const today = new Date();
      const calculatedAge =
        today.getFullYear() - birth.getFullYear();
      setAge(calculatedAge);
      setValue("age", calculatedAge);
    }
  }, [dob, setValue]);

  /* Password strength */
  useEffect(() => {
    if (!password) {
      setPasswordStrength("");
      return;
    }

    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;

    if (score <= 2) setPasswordStrength("Weak");
    else if (score <= 4) setPasswordStrength("Medium");
    else setPasswordStrength("Strong");
  }, [password]);

  /* Camera */
  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    if (videoRef.current) videoRef.current.srcObject = stream;
  };

  const capturePhoto = () => {
    if (!canvasRef.current || !videoRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(videoRef.current, 0, 0, 220, 160);
    const img = canvasRef.current.toDataURL("image/png");
    setPhoto(img);
    setValue("photo", img);
  };

  const onSubmit = (data: RegisterFormData) => {
    console.log("REGISTER DATA:", data);
    navigate("/login");
  };

  const onError = () => {
    const firstError = Object.values(errors)[0];
    setPopupError(
      (firstError?.message as string) ||
        "Please correct the highlighted errors"
    );
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex" }}>
      {/* HOME BUTTON */}
      <IconButton
        onClick={() => navigate("/")}
        sx={{
          position: "fixed",
          top: 16,
          left: 16,
          zIndex: 10,
          backgroundColor: "#fff",
          boxShadow: 2,
        }}
      >
        <HomeIcon />
      </IconButton>

      {/* LEFT PANEL */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
          color: "#fff",
          p: 6,
        }}
      >
        <Typography variant="h4" fontWeight={800}>
          Secure Today. <br />
          Protect Tomorrow.
        </Typography>
      </Box>

      {/* FORM */}
      <Box sx={{ flex: 1, display: "flex", alignItems: "center" }}>
        <Container maxWidth="lg">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Paper sx={{ p: 4, maxHeight: "90vh", overflowY: "auto" }}>
              <Typography variant="h5" fontWeight={700} mb={3}>
                Create Account
              </Typography>

              <form onSubmit={handleSubmit(onSubmit, onError)}>
                {/* ROLE */}
                <TextField select fullWidth label="Role Type" margin="normal" {...register("roleType")}
                  error={!!errors.roleType} helperText={errors.roleType?.message}>
                  <MenuItem value="USER">Single User</MenuItem>
                  <MenuItem value="ORG">Organization</MenuItem>
                </TextField>

                {/* BASIC INFO */}
                <TextField select fullWidth label="Salutation" margin="normal" {...register("salutation")}
                  error={!!errors.salutation} helperText={errors.salutation?.message}>
                  <MenuItem value="Mr">Mr</MenuItem>
                  <MenuItem value="Ms">Ms</MenuItem>
                  <MenuItem value="Mrs">Mrs</MenuItem>
                </TextField>

                <TextField fullWidth label="Full Name" margin="normal"
                  {...register("fullName")}
                  onInput={(e) => {
                    const i = e.target as HTMLInputElement;
                    i.value = i.value.replace(/[^A-Za-z\s]/g, "");
                  }}
                  error={!!errors.fullName} helperText={errors.fullName?.message}
                />

                <TextField select fullWidth label="Relation" margin="normal"
                  {...register("relation")}
                  error={!!errors.relation} helperText={errors.relation?.message}>
                  <MenuItem value="Father">Father</MenuItem>
                  <MenuItem value="Husband">Husband</MenuItem>
                </TextField>

                <TextField fullWidth label="Father / Husband Name" margin="normal"
                  {...register("guardianName")}
                  onInput={(e) => {
                    const i = e.target as HTMLInputElement;
                    i.value = i.value.replace(/[^A-Za-z\s]/g, "");
                  }}
                  error={!!errors.guardianName} helperText={errors.guardianName?.message}
                />

                {/* DOB + AGE */}
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, mt: 1 }}>
                  <TextField type="date" label="Date of Birth" InputLabelProps={{ shrink: true }}
                    {...register("dob")}
                    error={!!errors.dob} helperText={errors.dob?.message}
                  />
                  <TextField label="Age" value={age} InputProps={{ readOnly: true }} />
                </Box>

                {/* DETAILS */}
                <TextField select fullWidth label="Gender" margin="normal"
                  {...register("gender")}
                  error={!!errors.gender} helperText={errors.gender?.message}>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </TextField>

                <TextField fullWidth label="Profession" margin="normal"
                  {...register("profession")}
                  onInput={(e) => {
                    const i = e.target as HTMLInputElement;
                    i.value = i.value.replace(/[^A-Za-z\s]/g, "");
                  }}
                  error={!!errors.profession} helperText={errors.profession?.message}
                />

                <TextField fullWidth label="Education" margin="normal"
                  {...register("education")}
                  onInput={(e) => {
                    const i = e.target as HTMLInputElement;
                    i.value = i.value.replace(/[^A-Za-z\s]/g, "");
                  }}
                  error={!!errors.education} helperText={errors.education?.message}
                />

                <TextField select fullWidth label="Education Type" margin="normal"
                  {...register("educationType")}
                  error={!!errors.educationType} helperText={errors.educationType?.message}>
                  <MenuItem value="Full Time">Full Time</MenuItem>
                  <MenuItem value="Part Time">Part Time</MenuItem>
                </TextField>

                <TextField fullWidth label="Grade / Percentage" margin="normal"
                  {...register("grade")}
                  error={!!errors.grade} helperText={errors.grade?.message}
                />

                <TextField select fullWidth label="Marital Status" margin="normal"
                  {...register("maritalStatus")}
                  error={!!errors.maritalStatus} helperText={errors.maritalStatus?.message}>
                  <MenuItem value="Single">Single</MenuItem>
                  <MenuItem value="Married">Married</MenuItem>
                </TextField>

                {/* IDENTITY */}
              <TextField
  label="Aadhaar Number"
  margin="normal"
  fullWidth
  value={aadhaarMasked || aadhaar || ""}
  onChange={(e) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 12);

    // store ONLY digits in form state
    setValue("aadhaar", raw, { shouldValidate: true });

    // mask only for UI
    if (raw.length === 12) {
      setAadhaarMasked(`XXXX XXXX ${raw.slice(-4)}`);
    } else {
      setAadhaarMasked(raw);
    }
  }}
  error={!!errors.aadhaar}
  helperText={errors.aadhaar?.message}
/>


                <TextField fullWidth label="Personal ID" margin="normal"
                  value={personalId} InputProps={{ readOnly: true }} />

                {/* CONTACT */}
                <TextField fullWidth label="Mobile Number" margin="normal"
                  {...register("mobile")}
                  onInput={(e) => {
                    const i = e.target as HTMLInputElement;
                    i.value = i.value.replace(/\D/g, "").slice(0, 10);
                  }}
                  error={!!errors.mobile} helperText={errors.mobile?.message}
                />

                <TextField fullWidth label="Email" margin="normal"
                  {...register("email")}
                  error={!!errors.email} helperText={errors.email?.message}
                />

                <TextField fullWidth label="Address" margin="normal"
                  {...register("address")}
                  error={!!errors.address} helperText={errors.address?.message}
                />

                {/* SECURITY */}
                <TextField type="password" fullWidth label="Password" margin="normal"
                  {...register("password")}
                  error={!!errors.password} helperText={errors.password?.message}
                />

                {passwordStrength && (
                  <Typography
                    sx={{
                      color:
                        passwordStrength === "Weak"
                          ? "red"
                          : passwordStrength === "Medium"
                          ? "orange"
                          : "green",
                      mb: 2,
                    }}
                  >
                    Password Strength: {passwordStrength}
                  </Typography>
                )}

                <TextField type="password" fullWidth label="Confirm Password" margin="normal"
                  {...register("confirmPassword")}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message}
                />

                {/* CAMERA */}
                {roleType === "USER" && (
                  <>
                    <Button startIcon={<CameraAltIcon />} onClick={startCamera} sx={{ mt: 2 }}>
                      Open Camera
                    </Button>
                    <video ref={videoRef} autoPlay width={220} />
                    <canvas ref={canvasRef} width={220} height={160} hidden />
                    <Button onClick={capturePhoto}>Capture Photo</Button>
                    {photo && <img src={photo} width={120} alt="Profile" />}
                  </>
                )}

                <Button type="submit" fullWidth variant="contained" sx={{ mt: 4 }}>
                  Signup
                </Button>
              </form>
            </Paper>
          </motion.div>
        </Container>
      </Box>

      {/* POPUP ERROR */}
      <Snackbar
        open={!!popupError}
        autoHideDuration={4000}
        onClose={() => setPopupError(null)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="error" onClose={() => setPopupError(null)}>
          {popupError}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Register;

