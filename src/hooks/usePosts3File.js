import { useState } from "react";
import { useSelector } from "react-redux";

export const usePosts3File = () => {
  const { token } = useSelector((state) => state.auth);
  const [image, setImage] = useState("");

  const posts3File = async (file) => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://3.68.230.158/api/file/upload", {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Upload failed with status ${response.status}: ${errorText}`
        );
      }

      const contentType = response.headers.get("content-type");
      let result;

      if (contentType && contentType.includes("application/json")) {
        try {
          result = await response.json();
        } catch (jsonError) {
          throw new Error("Failed to parse JSON response");
        }
      } else {
        result = await response.text();
      }

      setImage(result);
      return result;
    } catch (error) {
      throw error;
    }
  };

  return {
    posts3File,
    image,
  };
};

export const useGroupImport = () => {
  const { token } = useSelector((state) => state.auth);

  const addImport = async (data) => {
    try {
      const response = await fetch(
        `http://3.68.230.158/api/students/import?groupId=${data.id}`,
        {
          method: "POST",
          body: data.formData,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Ошибка при загрузке файла");
      }

      return await response.json();
    } catch (error) {
      console.error("Ошибка при загрузке файла:", error);
      throw error;
    }
  };

  return {
    addImport,
  };
};
