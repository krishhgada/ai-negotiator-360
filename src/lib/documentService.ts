import { supabase } from './supabase';

export interface ProcessDocumentResult {
  success: boolean;
  error?: string;
  skills?: {
    technical: string[];
    soft: string[];
    certifications: string[];
    languages: string[];
    tools: string[];
  };
}

/**
 * Upload resume file to Supabase Storage
 */
export async function uploadResume(
  negotiationId: string,
  userId: string,
  file: File
): Promise<{ fileUrl: string | null; error: any }> {
  try {
    const filePath = `${userId}/${negotiationId}/resume.${file.name.split('.').pop()}`;

    const { data, error } = await supabase.storage
      .from('negotiation-documents')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true,
      });

    if (error) {
      return { fileUrl: null, error };
    }

    // For private buckets, we pass the file path directly instead of a URL
    // The Edge Function will use the path to download the file
    return { fileUrl: filePath, error: null };
  } catch (error) {
    return { fileUrl: null, error };
  }
}

/**
 * Upload job description file to Supabase Storage
 */
export async function uploadJobDescription(
  negotiationId: string,
  userId: string,
  file: File
): Promise<{ fileUrl: string | null; error: any }> {
  try {
    const filePath = `${userId}/${negotiationId}/job-desc.${file.name.split('.').pop()}`;

    const { data, error } = await supabase.storage
      .from('negotiation-documents')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true,
      });

    if (error) {
      return { fileUrl: null, error };
    }

    // For private buckets, we pass the file path directly instead of a URL
    // The Edge Function will use the path to download the file
    return { fileUrl: filePath, error: null };
  } catch (error) {
    return { fileUrl: null, error };
  }
}

/**
 * Process resume (either from file or pasted text)
 */
export async function processResume(
  negotiationId: string,
  userId: string,
  fileOrText: File | string,
  isFile: boolean
): Promise<ProcessDocumentResult> {
  try {
    let fileUrl: string | undefined;
    let text: string | undefined;

    if (isFile && fileOrText instanceof File) {
      // Upload file first
      const uploadResult = await uploadResume(negotiationId, userId, fileOrText);
      if (uploadResult.error) {
        return {
          success: false,
          error: uploadResult.error.message || 'Failed to upload resume file',
        };
      }
      fileUrl = uploadResult.fileUrl || undefined;
    } else if (!isFile && typeof fileOrText === 'string') {
      text = fileOrText;
    } else {
      return {
        success: false,
        error: 'Invalid input: expected File or string',
      };
    }

    // Call Edge Function to process
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return {
        success: false,
        error: 'Not authenticated',
      };
    }

    try {
      console.log('🔵 Attempting to invoke Edge Function with:', {
        negotiationId,
        userId,
        documentType: 'resume',
        hasFileUrl: !!fileUrl,
        hasText: !!text,
      });

      const { data, error } = await supabase.functions.invoke('process-documents', {
        body: {
          negotiationId,
          userId,
          documentType: 'resume',
          fileUrl: fileUrl || null,
          text: text || null,
        },
      });

      console.log('🔵 Edge Function response:', { data, error });

      if (error) {
        console.error('🔴 Edge Function error:', error);
        console.error('🔴 Error details:', JSON.stringify(error, null, 2));
        return {
          success: false,
          error: error.message || 'Failed to process resume',
        };
      }

      if (data?.error) {
        console.error('🔴 Edge Function returned error:', data.error);
        if (data.details) {
          console.error('🔴 Error details:', data.details);
        }
        return {
          success: false,
          error: data.error,
        };
      }

      console.log('✅ Edge Function success:', data);
      return {
        success: true,
        skills: data?.skills,
      };
    } catch (invokeError: any) {
      console.error('🔴 Failed to invoke Edge Function - CATCH BLOCK:', invokeError);
      console.error('🔴 Error name:', invokeError.name);
      console.error('🔴 Error message:', invokeError.message);
      console.error('🔴 Error stack:', invokeError.stack);
      console.error('🔴 Full error object:', JSON.stringify(invokeError, null, 2));
      return {
        success: false,
        error: `Failed to send request to Edge Function: ${invokeError.message}`,
      };
    }
  } catch (error: any) {
    console.error('Unexpected error in processResume:', error);
    return {
      success: false,
      error: error.message || 'An unexpected error occurred',
    };
  }
}

/**
 * Process job description (either from file or pasted text)
 */
export async function processJobDescription(
  negotiationId: string,
  userId: string,
  fileOrText: File | string,
  isFile: boolean
): Promise<ProcessDocumentResult> {
  try {
    let fileUrl: string | undefined;
    let text: string | undefined;

    if (isFile && fileOrText instanceof File) {
      // Upload file first
      const uploadResult = await uploadJobDescription(negotiationId, userId, fileOrText);
      if (uploadResult.error) {
        return {
          success: false,
          error: uploadResult.error.message || 'Failed to upload job description file',
        };
      }
      fileUrl = uploadResult.fileUrl || undefined;
    } else if (!isFile && typeof fileOrText === 'string') {
      text = fileOrText;
    } else {
      return {
        success: false,
        error: 'Invalid input: expected File or string',
      };
    }

    // Call Edge Function to process
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return {
        success: false,
        error: 'Not authenticated',
      };
    }

    try {
      const { data, error } = await supabase.functions.invoke('process-job-description', {
        body: {
          negotiationId,
          userId,
          fileUrl: fileUrl || null,
          text: text || null,
        },
      });

      if (error) {
        console.error('Edge Function error:', error);
        return {
          success: false,
          error: error.message || 'Failed to process job description',
        };
      }

      if (data?.error) {
        console.error('Edge Function returned error:', data.error);
        return {
          success: false,
          error: data.error,
        };
      }

      return {
        success: true,
        skills: data?.skills,
      };
    } catch (invokeError: any) {
      console.error('Failed to invoke Edge Function:', invokeError);
      return {
        success: false,
        error: invokeError.message || 'Failed to send request to Edge Function',
      };
    }
  } catch (error: any) {
    console.error('Unexpected error in processJobDescription:', error);
    return {
      success: false,
      error: error.message || 'An unexpected error occurred',
    };
  }
}

