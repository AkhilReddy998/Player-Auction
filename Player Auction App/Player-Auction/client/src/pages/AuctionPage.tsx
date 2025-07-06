// CREATE AUCTION PAGE - React (TypeScript + Tailwind + Formik + Yup)

import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

import { Button } from "@/components/ui/button";

import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Card, Input } from "@/components/common";
import { CardContent } from "@/components/ui/card";

const CreateAuctionSchema = Yup.object().shape({
  sportType: Yup.string().required("Sport type is required"),
  season: Yup.string().required("Season is required"),
  auctionName: Yup.string().required("Auction name is required"),
  date: Yup.string().required("Auction date is required"),
  time: Yup.string().required("Auction time is required"),
  pointsPerTeam: Yup.number().required().min(1),
  baseBid: Yup.number().required().min(1),
  bidIncrement: Yup.number().required().min(1),
  maxPlayers: Yup.number().required().min(1),
  minPlayers: Yup.number().required().min(1),
});

const CreateAuction: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto p-4">
      <Card>
        <CardContent>
          <h2 className="text-2xl font-bold mb-4">Create Auction</h2>

          <Formik
            initialValues={{
              sportType: "",
              season: "",
              auctionName: "",
              date: "",
              time: "",
              pointsPerTeam: 0,
              baseBid: 0,
              bidIncrement: 0,
              maxPlayers: 0,
              minPlayers: 0,
            }}
            validationSchema={CreateAuctionSchema}
            onSubmit={async (values, actions) => {
              try {
                await axios.post("/api/auctions", values);
                navigate("/my-auctions");
              } catch (error) {
                console.error("Error creating auction:", error);
              }
            }}
          >
            {({ isSubmitting }) => (
              <Form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label>Sport Type</label>
                  <Field
                    name="sportType"
                    as="select"
                    className="w-full p-2 border rounded"
                  >
                    <option value="">Select</option>
                    <option value="Cricket">Cricket</option>
                    <option value="Football">Football</option>
                  </Field>
                  <ErrorMessage
                    name="sportType"
                    component="div"
                    className="text-red-500"
                  />
                </div>

                <div>
                  <label>Season</label>
                  <Field name="season" type="text" as={Input} />
                  <ErrorMessage
                    name="season"
                    component="div"
                    className="text-red-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label>Auction Name</label>
                  <Field name="auctionName" type="text" as={Input} />
                  <ErrorMessage
                    name="auctionName"
                    component="div"
                    className="text-red-500"
                  />
                </div>

                <div>
                  <label>Date</label>
                  <Field name="date" type="date" as={Input} />
                  <ErrorMessage
                    name="date"
                    component="div"
                    className="text-red-500"
                  />
                </div>

                <div>
                  <label>Time</label>
                  <Field name="time" type="time" as={Input} />
                  <ErrorMessage
                    name="time"
                    component="div"
                    className="text-red-500"
                  />
                </div>

                <div>
                  <label>Points Per Team</label>
                  <Field name="pointsPerTeam" type="number" as={Input} />
                  <ErrorMessage
                    name="pointsPerTeam"
                    component="div"
                    className="text-red-500"
                  />
                </div>

                <div>
                  <label>Base Bid</label>
                  <Field name="baseBid" type="number" as={Input} />
                  <ErrorMessage
                    name="baseBid"
                    component="div"
                    className="text-red-500"
                  />
                </div>

                <div>
                  <label>Bid Increment</label>
                  <Field name="bidIncrement" type="number" as={Input} />
                  <ErrorMessage
                    name="bidIncrement"
                    component="div"
                    className="text-red-500"
                  />
                </div>

                <div>
                  <label>Max Players Per Team</label>
                  <Field name="maxPlayers" type="number" as={Input} />
                  <ErrorMessage
                    name="maxPlayers"
                    component="div"
                    className="text-red-500"
                  />
                </div>

                <div>
                  <label>Min Players Per Team</label>
                  <Field name="minPlayers" type="number" as={Input} />
                  <ErrorMessage
                    name="minPlayers"
                    component="div"
                    className="text-red-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <Button type="submit" disabled={isSubmitting}>
                    Create Auction
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreateAuction;
