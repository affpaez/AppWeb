import { supabase, PRODUCTOS_BUCKET } from '../../api/supabaseClient';

/**
 * Subir imagen a Supabase Storage
 */
export const uploadImage = async (
  file: File, 
  folder: string = 'productos'
): Promise<string> => {
  try {
    if (!file) {
      throw new Error('No se proporcionó ningún archivo');
    }

    // Validar tipo
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Formato no válido. Usa JPG, PNG o WEBP');
    }

    // Validar tamaño (5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      throw new Error('La imagen no puede exceder 5MB');
    }

    // Generar nombre único
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(7);
    const extension = file.name.split('.').pop();
    const fileName = `${folder}/${timestamp}-${randomString}.${extension}`;

    // Subir a Supabase
    const { data, error } = await supabase.storage
      .from(PRODUCTOS_BUCKET)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) throw new Error(`Error al subir: ${error.message}`);

    // Obtener URL pública
    const { data: publicUrlData } = supabase.storage
      .from(PRODUCTOS_BUCKET)
      .getPublicUrl(data.path);

    return publicUrlData.publicUrl;
  } catch (error) {
    console.error('Error en uploadImage:', error);
    throw error;
  }
};

/**
 * Eliminar imagen de Supabase
 */
export const deleteImage = async (imageUrl: string): Promise<void> => {
  try {
    if (!imageUrl) return;

    const urlParts = imageUrl.split(`${PRODUCTOS_BUCKET}/`);
    if (urlParts.length < 2) return;

    const filePath = urlParts[1];

    const { error } = await supabase.storage
      .from(PRODUCTOS_BUCKET)
      .remove([filePath]);

    if (error) console.error('Error al eliminar:', error);
  } catch (error) {
    console.error('Error en deleteImage:', error);
  }
};

/**
 * Actualizar imagen (elimina anterior y sube nueva)
 */
export const updateImage = async (
  oldImageUrl: string | null, 
  newFile: File, 
  folder: string = 'productos'
): Promise<string> => {
  const newImageUrl = await uploadImage(newFile, folder);
  if (oldImageUrl) await deleteImage(oldImageUrl);
  return newImageUrl;
};