import { convertFileSize, compactFilename } from '@/util/files';
import { Box } from '@chakra-ui/react';
import { useDropzone } from 'react-dropzone';

interface PcapDropzoneProps {
  file: File | null;
  onDrop: (_file: File) => void;
  onError?: (_error: Error) => void;
}


/**
 * @file PcapDropzone.tsx
 * 
 * Component for the dropzone for PCAP files.
 */
const PcapDropzone = ({ file, onDrop, onError }: PcapDropzoneProps) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      // We only accept one file
      if (acceptedFiles.length == 1) {
        onDrop(acceptedFiles[0]);
      }
    },
    onError
  });

  return (
    <Box
      {...getRootProps()}
      border="2px dashed #ccc"
      borderRadius="5px"
      p="20px"
      textAlign="center"
      cursor="pointer"
    >
      <input {...getInputProps()} />

      {file && (
        <p>
          {compactFilename(file.name)} - {convertFileSize(file.size)}
        </p>
      )}

      {isDragActive ? (
        <p>Drop the files here ...</p>
      ) : (
        <p>Drag &apos;n&apos; drop the PCAP file here, or click to select it manually</p>
      )}
    </Box>
  );


}

export default PcapDropzone
