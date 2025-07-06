// JoinAuction.tsx

import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/common";

const JoinAuctionSchema = Yup.object().shape({
  code: Yup.string().required("Auction code is required"),
});

const JoinAuction: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto mt-8 p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Join Auction</h2>
      <Formik
        initialValues={{ code: "" }}
        validationSchema={JoinAuctionSchema}
        onSubmit={async (values, actions) => {
          try {
            const token = localStorage.getItem("token");
            const res = await axios.post("/api/auctions/join", values, {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            });
            navigate("/my-auctions");
          } catch (error: any) {
            alert(error.response?.data?.message || "Failed to join auction");
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col gap-4">
            <div>
              <label>Auction Code</label>
              <Field name="code" type="text" as={Input} />
              <ErrorMessage
                name="code"
                component="div"
                className="text-red-500"
              />
            </div>
            <Button type="submit" disabled={isSubmitting}>
              Join Auction
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default JoinAuction;
