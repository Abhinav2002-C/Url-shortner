import pool from "../config/db.js";

export const createUser = async (req, res) => {
  try {  
   
    
    
    //  Extract data from request body
    const { name, email } = req.body;

    //  Basic validation
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required"
      });
    }

    // 3️⃣ Insert query
    const query = `
      INSERT INTO users (name, email)
      VALUES ($1, $2)
      RETURNING  name, email
    `;

    const values = [name, email];

    const result = await pool.query(query, values);

    // 4️⃣ Success response
    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: result.rows[0]
    });

  } catch (error) {

    // 5️⃣ Handle duplicate email (UNIQUE constraint)
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "Email already exists"
      });
    }

    console.error("Create user error:", error);

    // 6️⃣ Generic server error
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
    