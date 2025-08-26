import { styled } from "@mui/material";
import React from "react";
import { useParams } from "react-router-dom";
import {
  useGetPresentationLessonQuery,
  useGetVideoLessonQuery,
} from "../../redux/api/course.service";

const VideoStreamingPresentation = () => {
  const { lessonId, page } = useParams();
  const { data = [] } = useGetVideoLessonQuery(lessonId, {
    skip: page !== "video",
  });
  const { data: presentationData = [] } = useGetPresentationLessonQuery(
    lessonId,
    {
      skip: page !== "presentation",
    }
  );

  return (
    <div>
      {page === "video"
        ? data?.map((item) => (
            <Container key={item.id}>
              <VideoPlayer
                src={item.link}
                controls
                autoPlay={false}
                // poster={item?.thumbnail}
              />
              <Title>{item?.name}</Title>

              <Description>{item?.description}</Description>
            </Container>
          ))
        : presentationData?.map((item) => (
            <Container key={item.id}>
              <Image
                src={item.linkFilePpt}
                controls
                autoPlay={false}
                // poster={item?.thumbnail}
              />
              <Title>{item?.name}</Title>

              <Description>{item?.description}</Description>
            </Container>
          ))}
    </div>
  );
};

export default VideoStreamingPresentation;

const Container = styled("div")({
  padding: "20px",
  borderRadius: "10px",
  background: "#FFFFFF",
  width: "100%",
  minHeight: "80vh",
});

const VideoPlayer = styled("video")({
  width: "100%",
  maxWidth: "792px",
  height: "464px",
  borderRadius: "10px",
  objectFit: "cover",
  backgroundColor: "#f0f0f0",
});

const Image = styled("img")({
  width: "792px",
  height: "464px",
  borderRadius: "10px",
  objectFit: "cover",
});
const Title = styled("h3")({
  fontSize: "20px",
  fontWeight: "400",
  color: "#000000",
  margin: "24px 0 16px 0",
});

const Description = styled("p")({
  maxWidth: "792px",
  fontSize: "15px",
  fontWeight: "400",
  color: "#000000",
});
