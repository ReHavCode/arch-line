const mongoose = require("mongoose");
// * Import projectExecutiveImgSchema for Relation
const {
  ProjectExecutiveImageSchema,
} = require("./project-executive-images.model");

const ProjectExecutiveSchema = mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 3,
    },
    lastName: {
      type: String,
      required: true,
    },
    biography: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
      min: 25,
    },
    profileImage: {
      type: ProjectExecutiveImageSchema,
      required: false,
      default: null,
    } ,
    employeeId: {
      type: String,
      unique: true,
      required: true,
      minLength: 10,
      maxLength: 10,
    },
    education: [
      {
        type: String,
        required: true,
      },
    ],
    experience: [
      {
        type: String,
        requried: true,
      },
    ],
    trainingExpertiseCertification: [
      {
        type: String,
        required: true,
      },
    ],
    country: {
      type: String ,
      required: true
    } ,
    city: {
      type: String ,
      required: true
    }
  },
  { timestamps: true }
);

ProjectExecutiveSchema.virtual("buildingProject", {
  ref: "Building",
  localField: "employeeId",
  foreignField: "projectExecutiveEmployeeId",
});

const ProjectExecutiveModel = mongoose.model(
  "ProjectExecutive",
  ProjectExecutiveSchema
);

module.exports = ProjectExecutiveModel;
