import { useState } from "react";

function FormularioContacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Elimina espacios al inicio, pero deja los del medio (ej: "Fernando Dubon")
    setFormData({
      ...formData,
      [name]: value.trimStart(),
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio.";
    }

    if (!formData.email.trim().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Ingresa un correo válido (ej: nombre@dominio.com).";
    }

    if (!formData.mensaje.trim()) {
      newErrors.mensaje = "El mensaje no puede estar vacío.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess(false);
    } else {
      setErrors({});
      setSuccess(true);

      // Aquí podrías mandar el formulario a un backend
      console.log("Datos enviados:", formData);

      setFormData({ nombre: "", email: "", mensaje: "" });
    }
  };

  const handleReset = () => {
    setFormData({ nombre: "", email: "", mensaje: "" });
    setErrors({});
    setSuccess(false);
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="mb-4">Contacto · Portafolio de Carlos</h2>
        <form onSubmit={handleSubmit}>
          {/* Nombre */}
          <div className="mb-3">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              className={`form-control ${errors.nombre ? "is-invalid" : ""}`}
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
            />
            {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          {/* Mensaje */}
          <div className="mb-3">
            <label className="form-label">Mensaje</label>
            <textarea
              className={`form-control ${errors.mensaje ? "is-invalid" : ""}`}
              name="mensaje"
              rows="4"
              value={formData.mensaje}
              onChange={handleChange}
            />
            {errors.mensaje && <div className="invalid-feedback">{errors.mensaje}</div>}
          </div>

          {/* Botones */}
          <button type="submit" className="btn btn-primary me-2">Enviar</button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>Limpiar</button>
        </form>

        {/* Mensaje de éxito */}
        {success && (
          <div className="alert alert-success mt-3">
            ✅ ¡Mensaje enviado con éxito!
          </div>
        )}

        <p className="mt-3 text-muted small">
        </p>
      </div>
    </div>
  );
}

export default FormularioContacto;

