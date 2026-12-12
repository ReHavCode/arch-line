// * Model For Buildings
const mongoose = require("mongoose");

const BuildingSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minLength: 5,
    },
    description: {
      type: String,
      required: true,
    },
    client: {
      type: String ,
      required: true
    } ,
    summary: {
      type: String ,
      required: true
    } ,
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: false,
      default: null ,
    },
    city: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    squareFootage: {
      type: Number,
      required: true,
    },
    // * It is not taken from the user and is determined based on the employee (personal) id that the user enters.
    projectExecutive: [
      {
        type: mongoose.Types.ObjectId,
        ref: "ProjectExecutive",
        required: true,
      },
    ],
    marketSector: [
      {
        type: String,
        required: true,
      },
    ],
    architects: [
      {
        type: String ,
        required: true
      }
    ]
    ,
    progress: {
      type: Number ,
      min: 0 ,
      max: 100 ,
      required: false ,
      default: 0
    } ,
    location: {
      lat: {type: Number , required: true} ,
      lng: {type: Number , required: true}
    },
  },
  { 
    timestamps: true ,
    toJSON: {virtuals: true} ,
    toObject: {virtuals: true}
  }
);

BuildingSchema.virtual("images", {
  ref: "Image",
  localField: "_id",
  foreignField: "building"
});

const BuildingModel = mongoose.model("Building", BuildingSchema);

module.exports = BuildingModel;
