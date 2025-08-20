import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { backendApi } from '@/lib/constant';
import axios from 'axios';
import React, { useState } from 'react';

const SharingForm = ({ open, setOpen, fetchCommunityForms }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${backendApi}/community-form/submit`,
        formData,
        {
          withCredentials: true,
        }
      );

      if (response.status === 201) {
        setFormData({
          title: '',
          description: '',
          category: '',
        });
        setOpen(false);
        fetchCommunityForms();
      }
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-sm md:max-xl max-h-[95vh] overflow-y-auto text-darkBlue md:px-8">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-center sm:text-xl">
            Share Your Story
          </DialogTitle>
          <DialogDescription className="text-center text-sm text-gray-500">
            {`Submit personal stories you've experienced so far.`}
          </DialogDescription>
        </DialogHeader>

        <form id="form" onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block font-medium text-sm">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-medium text-sm">Description</label>
            <textarea
              rows="4"
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-medium text-sm">
              Relevant Category
            </label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-500 text-white hover:bg-blue-600 py-6"
          >
            SUBMIT
          </Button>
        </form>

        {/* <DialogFooter>
          <Button
            type="submit"
            className="w-full bg-blue-500 text-white hover:bg-blue-600 py-6"
          >
            SUBMIT
          </Button>
        </DialogFooter> */}
      </DialogContent>
    </Dialog>
  );
};

export default SharingForm;
